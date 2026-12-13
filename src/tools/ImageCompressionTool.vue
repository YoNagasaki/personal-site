<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const maxFileSize = 20 * 1024 * 1024
const acceptedFormats = ['image/jpeg', 'image/png', 'image/webp']
const file = ref(null)
const originalUrl = ref('')
const result = ref(null)
const format = ref('image/webp')
const quality = ref(80)
const maxSide = ref(1920)
const busy = ref(false)
const error = ref('')
let request = 0

const reduction = computed(() =>
  result.value && file.value ? 100 * (1 - result.value.size / file.value.size) : 0
)

function fileSize(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${bytes} B`
}

function clearResult() {
  request++
  busy.value = false
  error.value = ''
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
}

function selectFile(next) {
  if (!next) return
  clearResult()
  if (originalUrl.value) URL.revokeObjectURL(originalUrl.value)
  originalUrl.value = ''
  file.value = null

  if (!acceptedFormats.includes(next.type) && (next.type || !/\.(jpe?g|png|webp)$/i.test(next.name))) {
    error.value = '请选择 JPG、PNG 或 WebP 图片。'
  } else if (!next.size || next.size > maxFileSize) {
    error.value = '图片不能为空，且不能超过 20 MB。'
  } else {
    file.value = next
    originalUrl.value = URL.createObjectURL(next)
  }
}

function onPick(event) {
  selectFile(event.target.files[0])
  event.target.value = ''
}

watch([format, quality, maxSide], clearResult, { flush: 'sync' })

async function compress() {
  if (!file.value || busy.value) return
  clearResult()
  const current = request
  const { name, size } = file.value
  const type = format.value
  busy.value = true
  const image = new Image()
  let canvas

  try {
    image.src = originalUrl.value
    await image.decode()
    if (current !== request) return

    const scale = Math.min(1, maxSide.value / Math.max(image.naturalWidth, image.naturalHeight))
    const width = Math.max(1, Math.round(image.naturalWidth * scale))
    const height = Math.max(1, Math.round(image.naturalHeight * scale))
    canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (!context) throw new Error('无法在此浏览器中处理图片。')
    if (type === 'image/jpeg') {
      context.fillStyle = '#fff'
      context.fillRect(0, 0, width, height)
    }
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, 0, 0, width, height)

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, type, quality.value / 100))
    if (current !== request) return
    if (!blob || blob.type !== type) {
      error.value = '当前浏览器无法导出所选格式，请尝试切换为 JPG。'
      return
    }

    const extension = type === 'image/jpeg' ? 'jpg' : 'webp'
    result.value = {
      url: URL.createObjectURL(blob),
      name: `${name.replace(/\.[^.]+$/, '') || 'image'}-compressed.${extension}`,
      width,
      height,
      size: blob.size,
      smaller: blob.size < size
    }
  } catch {
    if (current === request) error.value = '无法处理这张图片。请确认文件可以正常打开，再试一次。'
  } finally {
    if (canvas) {
      canvas.width = 0
      canvas.height = 0
    }
    if (current === request) busy.value = false
  }
}

onBeforeUnmount(() => {
  clearResult()
  if (originalUrl.value) URL.revokeObjectURL(originalUrl.value)
})
</script>

<template>
  <div class="tool-panel compression-panel">
    <div class="upload-box" @dragover.prevent @drop.prevent="selectFile($event.dataTransfer.files[0])">
      <label class="tool-label" for="compress-file">选择图片，也可以拖到这里</label>
      <input id="compress-file" class="input" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" @change="onPick" />
      <p class="hint">支持 JPG、PNG、WebP，单张最大 20 MB。动画只会导出为静态图。</p>
    </div>

    <div class="compression-settings">
      <div class="field">
        <label for="compress-format">输出格式</label>
        <select id="compress-format" v-model="format" class="select">
          <option value="image/webp">WebP</option>
          <option value="image/jpeg">JPG（透明区域填白）</option>
        </select>
      </div>
      <div class="field">
        <label for="compress-size">最长边像素（不放大）</label>
        <select id="compress-size" v-model.number="maxSide" class="select">
          <option :value="2560">2560 px</option>
          <option :value="1920">1920 px</option>
          <option :value="1280">1280 px</option>
          <option :value="800">800 px</option>
        </select>
      </div>
      <div class="field quality-field">
        <label for="compress-quality">画质：{{ quality }}%</label>
        <input id="compress-quality" v-model.number="quality" type="range" min="20" max="100" step="5" />
      </div>
    </div>

    <div class="tool-actions">
      <button class="btn btn-primary" type="button" :disabled="!file || busy" @click="compress">
        {{ busy ? '正在处理…' : '压缩图片' }}
      </button>
      <a v-if="result" class="btn btn-ghost" :href="result.url" :download="result.name">下载压缩图</a>
    </div>
    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <div v-if="file" class="comparison">
      <figure>
        <figcaption class="tool-label">原图 · {{ fileSize(file.size) }}</figcaption>
        <img :src="originalUrl" alt="原图预览" />
      </figure>
      <figure v-if="result">
        <figcaption class="tool-label">压缩后 · {{ fileSize(result.size) }} · {{ result.width }} × {{ result.height }}</figcaption>
        <img :src="result.url" alt="压缩后的图片预览" />
      </figure>
    </div>
    <p v-if="result" class="hint" role="status">
      {{ result.smaller ? `图像体积减少 ${reduction.toFixed(1)}%。` : '文件体积未减少，可以降低画质或缩小尺寸后再试。' }}
    </p>
  </div>
</template>

<style scoped>
.upload-box {
  display: grid;
  gap: 8px;
  padding: 16px;
  border: 1px dashed var(--border-strong);
  border-radius: 16px;
  background: var(--surface-2);
}

.upload-box .hint {
  margin-top: 0;
}

.compression-settings,
.comparison {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 18px;
}

.quality-field {
  grid-column: 1 / -1;
}

.comparison figure {
  min-width: 0;
  margin: 0;
}

.comparison img {
  display: block;
  width: 100%;
  height: 220px;
  object-fit: contain;
  margin-top: 6px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-2);
}

.error {
  margin-top: 12px;
  color: var(--danger);
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
  transform: none;
}

@media (max-width: 560px) {
  .compression-settings,
  .comparison {
    grid-template-columns: 1fr;
  }
}
</style>
