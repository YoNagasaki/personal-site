<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useDownload } from './files'
const video = useRoute().params.id === 'video-audio'
const file = ref(null)
const format = ref('mp3')
const status = ref('')
const error = ref('')
const {url,replace} = useDownload()
let worker
let request = 0
function stop() {
  request++
  worker?.terminate()
  worker = null
  status.value = ''
}
function change(event) {
  replace()
  error.value = ''
  file.value = event.target.files[0]
}
async function convert() {
  const id = ++request
  replace()
  error.value = ''
  if (file.value.size>100*1024**2) { error.value='文件超过 100 MB。'; return }
  status.value = '正在读取音轨…'
  const probe = document.createElement(video ? 'video' : 'audio')
  const source = URL.createObjectURL(file.value)
  try {
    // 在申请完整 PCM 缓冲区前先检查容器声明的时长。
    const duration = await new Promise(resolve => {
      probe.onloadedmetadata = () => resolve(probe.duration)
      probe.onerror = () => resolve(NaN)
      probe.preload = 'metadata'
      probe.src = source
    })
    if (id!==request) return
    if (duration>600 && Number.isFinite(duration)) {
      error.value='请选择不超过 10 分钟的文件。'
      stop()
      return
    }
    const ctx = new OfflineAudioContext(2,1,44100)
    const audio = await ctx.decodeAudioData(await file.value.arrayBuffer())
    if (id!==request) return
    if (audio.numberOfChannels>2 || audio.duration>600) {
      error.value = '请选择不超过 10 分钟的单声道或双声道文件。'
      stop()
      return
    }
    status.value = '正在编码…'
    const channels = Array.from({length:audio.numberOfChannels},(_,i)=>audio.getChannelData(i))
    worker = new Worker(new URL('./audio.worker.js', import.meta.url), {type:'module'})
    worker.onmessage = ({data})=>{
      if (id!==request) return
      if (data.blob) { replace(data.blob); stop() }
      else status.value=`正在编码 ${data.percent}%`
    }
    worker.onerror = ()=>{ if (id===request) { error.value='编码失败，请更换文件重试。'; stop() } }
    worker.postMessage({channels, rate:audio.sampleRate,format:format.value},channels.map(c=>c.buffer))
  } catch {
    if (id!==request) return
    error.value='没有可读取的音轨，或当前浏览器不支持该文件的编码。'
    stop()
  } finally {
    URL.revokeObjectURL(source)
  }
}
onBeforeUnmount(stop)
</script>
<template>
  <section class="tool-panel">
    <label class="field">选择{{ video?'视频':'音频' }}文件
      <input class="input" type="file" :accept="video?'video/*':'audio/*'" :disabled="!!status" @change="change" />
    </label>
    <p class="hint">最多 100 MB、10 分钟。{{ video?'建议使用 MP4（AAC）或 WebM（Opus）。':'可尝试 MP3、WAV、FLAC、M4A。' }}能否解码取决于浏览器。</p>
    <div class="tool-actions">
      <select class="select" aria-label="输出格式" v-model="format" :disabled="!!status" @change="replace()">
        <option value="mp3">MP3 · 320 kbps</option><option value="wav">WAV · 16 bit</option>
      </select>
      <button v-if="status" class="btn btn-ghost" @click="stop">取消</button>
      <button v-else class="btn btn-primary" :disabled="!file" @click="convert">{{ video?'提取音频':'开始转换' }}</button>
      <a v-if="url" :href="url" class="btn btn-ghost" :download="file.name.replace(/\.[^.]+$/, '')+'.'+format">下载音频</a>
    </div>
    <p role="status">{{ status }}</p><p v-if="error" role="alert">{{ error }}</p>
    <audio v-if="url" :src="url" controls />
  </section>
</template>
<style scoped>
.select { width:auto; } audio { width:100%; margin-top:16px; }
</style>
