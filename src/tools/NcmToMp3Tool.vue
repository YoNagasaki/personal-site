<script setup>
import { onBeforeUnmount, ref } from 'vue'

const picker = ref(null)
const file = ref(null)
const result = ref(null)
const status = ref('')
const error = ref('')
const dragging = ref(false)
const percent = ref(null)
let worker = null

function size(bytes) {
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

function stop() {
  worker?.terminate()
  worker = null
  status.value = ''
  percent.value = null
}

function reset() {
  stop()
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
  file.value = null
  error.value = ''
}

function select([selected, extra]) {
  dragging.value = false
  if (!selected || worker) return
  picker.value.value = ''
  reset()
  if (extra) error.value = '请一次选择一个文件。'
  else if (!/\.ncm$/i.test(selected.name)) error.value = '请选择扩展名为 .ncm 的网易云音乐文件。'
  else if (!selected.size) error.value = '文件为空，请重新选择。'
  else if (selected.size > 100 * 1024 * 1024) error.value = '文件超过 100 MB，请选择较小的文件。'
  else file.value = selected
}

function fail(message) {
  stop()
  error.value = message
}

async function decode(buffer, task) {
  status.value = '正在解码 FLAC 音轨…'
  try {
    // Web Audio 只能在主线程创建上下文。统一重采样至 MP3 支持的 44.1 kHz。
    const context = new OfflineAudioContext(2, 1, 44100)
    const audio = await context.decodeAudioData(buffer)
    if (task !== worker) return
    if (audio.numberOfChannels > 2) return fail('暂不支持两个声道以上的音轨。')
    const channels = Array.from({ length: audio.numberOfChannels }, (_, i) => audio.getChannelData(i))
    status.value = '正在编码 MP3'
    percent.value = 0
    task.postMessage({ channels, sampleRate: audio.sampleRate }, channels.map(channel => channel.buffer))
  } catch {
    if (task === worker) fail('无法解码 FLAC 音轨，请检查文件是否完整，或换用支持 FLAC 的浏览器。')
  }
}

function convert() {
  if (!file.value || worker) return
  error.value = ''
  status.value = '正在读取 NCM 文件…'
  const loadError = '无法启动转换器，请刷新页面后重试。'
  try {
    const task = new Worker(new URL('./ncm.worker.js', import.meta.url), { type: 'module' })
    worker = task
    task.onerror = () => { if (task === worker) fail(loadError) }
    task.onmessage = ({ data }) => {
      if (task !== worker) return
      if (data.type === 'decode') decode(data.buffer, task)
      if (data.type === 'progress') percent.value = data.percent
      if (data.type === 'error') fail(data.message)
      if (data.type === 'done') {
        result.value = {
          url: URL.createObjectURL(data.blob),
          name: `${file.value.name.slice(0, -4) || 'music'}.mp3`,
          size: size(data.blob.size),
          detail: data.source === 'MP3' ? '原始 MP3 音轨 · 未重新压缩' : 'FLAC 转 MP3 · 320 kbps'
        }
        stop()
      }
    }
    task.postMessage({ file: file.value })
  } catch {
    fail(loadError)
  }
}

onBeforeUnmount(reset)
</script>

<template>
  <div class="tool-panel">
    <input ref="picker" type="file" accept=".ncm" hidden @change="select($event.target.files)" />
    <button class="drop" :class="{ dragging }" type="button" :disabled="!!status"
      @click="picker.click()" @dragover.prevent="dragging = !status" @dragleave="dragging = false"
      @drop.prevent="select($event.dataTransfer.files)">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" aria-hidden="true">
        <path d="M4 21v6m8-13v20m8-28v36m8-27v18m8-23v28m8-18v8" />
      </svg>
      <strong>{{ file ? file.name : '选择 NCM 文件，或拖到这里' }}</strong>
      <span>{{ file ? `${size(file.size)}${status ? '' : ' · 点击更换文件'}` : '一次转换一个文件，最大 100 MB' }}</span>
    </button>

    <div v-if="result" class="output">
      <strong role="status">{{ result.name }}</strong>
      <span>{{ result.detail }} · {{ result.size }}</span>
      <audio :src="result.url" controls preload="metadata" aria-label="试听转换后的 MP3" />
    </div>
    <div v-if="status" class="output" role="status">
      <span>{{ status }} {{ percent === null ? '' : `${percent}%` }}</span>
      <progress max="100" :value="percent" aria-label="转换进度" />
    </div>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <div class="tool-actions">
      <a v-if="result" class="btn btn-primary" :href="result.url" :download="result.name">下载 MP3</a>
      <button v-else-if="status" class="btn btn-ghost" type="button" @click="stop">取消转换</button>
      <button v-else class="btn btn-primary" type="button" :disabled="!file" @click="convert">转换为 MP3</button>
      <button v-if="file && !status" type="button" class="btn btn-ghost" @click="reset">清空</button>
    </div>
    <p class="hint">MP3 音轨将直接导出，FLAC 音轨将转为 320 kbps MP3。请仅转换你有权处理的文件。</p>
  </div>
</template>

<style scoped>
.drop, .output {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  overflow-wrap: anywhere;
}

.drop {
  width: 100%;
  justify-items: center;
  padding: 32px 16px;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius);
  background: var(--surface-2);
}

.drop > * { pointer-events: none; }
.drop svg { color: var(--accent); margin-bottom: 6px; }
.drop:hover:enabled, .dragging { background: var(--accent-soft); border-color: var(--accent); }
.drop:disabled { cursor: progress; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
.output, .error { margin-top: 18px; }
.error { color: var(--danger); }
span { color: var(--text-soft); font-size: 0.88rem; }
audio, progress { width: 100%; min-width: 0; accent-color: var(--accent); }
</style>
