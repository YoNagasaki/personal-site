<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import FileList from './FileList.vue'
import { checkImage, useDownload } from './files'
const mode = useRoute().params.id
const join = mode==='image-join'
const picker = mode==='color-picker'
const files=ref([]), direction=ref('vertical'), format=ref('png')
const canvas=ref(null), error=ref(''), busy=ref(false), color=ref(null)
const {url,replace}=useDownload()
watch([files,direction,format],()=>{
  replace(); color.value=null; error.value=''
  if (canvas.value) canvas.value.width=0
  if (picker && files.value.length) render()
})
async function render() {
  busy.value=true
  error.value=''
  replace()
  const images=[]
  const el=canvas.value
  try {
    let pixels=0
    for (const file of files.value) {
      const img=checkImage(await createImageBitmap(file))
      images.push(img)
      pixels+=img.width*img.height
      if (pixels>32000000) throw new Error('图片总像素过大，请减少图片数量。')
    }
    const vertical=direction.value==='vertical'
    const width = vertical ? Math.max(...images.map(i=>i.width)) : images.reduce((n,i)=>n+i.width,0)
    const height = vertical ? images.reduce((n,i)=>n+i.height,0) : Math.max(...images.map(i=>i.height))
    if (width*height>32000000 || Math.max(width,height)>16000) throw new Error('拼接后尺寸过大，请先压缩或减少图片。')
    el.width=width; el.height=height
    const ctx=el.getContext('2d')
    if (format.value==='jpeg') { ctx.fillStyle='#fff'; ctx.fillRect(0,0,width,height) }
    let offset=0
    for (const img of images) {
      ctx.drawImage(img, vertical?0:offset,vertical?offset:0)
      offset+=vertical?img.height:img.width
    }
    if (picker) return
    const type=`image/${format.value}`
    const blob=await new Promise(resolve=>el.toBlob(resolve,type,.94))
    if (blob?.type!==type) throw new Error('当前浏览器不支持该格式。')
    if (canvas.value) replace(blob)
  } catch (e) { el.width=0; error.value=e.name==='Error'?e.message:'无法读取该图片，请尝试 PNG 或 JPG。' }
  finally { images.forEach(img=>img.close()); busy.value=false }
}
function pick(e) {
  if (!picker) return
  const el=canvas.value
  const box=el.getBoundingClientRect()
  const x=Math.floor((e.clientX-box.left)*el.width/box.width)
  const y=Math.floor((e.clientY-box.top)*el.height/box.height)
  const [r,g,b,a]=el.getContext('2d').getImageData(x,y,1,1).data
  color.value={ hex:'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase(),rgb:`rgb(${r}, ${g}, ${b})`,alpha:Math.round(a/255*100) }
}
</script>
<template>
  <section class="tool-panel">
    <FileList v-model="files" :multiple="join" accept="image/png,image/jpeg,image/webp,image/bmp" :busy="busy" />
    <div v-if="!picker" class="tool-actions">
      <select v-if="join" v-model="direction" class="select" aria-label="方向" :disabled="busy"><option value="vertical">纵向拼接</option><option value="horizontal">横向拼接</option></select>
      <select v-model="format" class="select" aria-label="格式" :disabled="busy"><option value="png">PNG</option><option value="jpeg">JPG</option><option value="webp">WebP</option></select>
      <button class="btn btn-primary" :disabled="busy || files.length<(join?2:1)" @click="render">{{ join?'拼接图片':'转换图片' }}</button>
      <a v-if="url" class="btn btn-ghost" :href="url" :download="'image.'+(format==='jpeg'?'jpg':format)">下载图片</a>
    </div>
    <p v-if="busy" role="status">正在读取…</p><p v-if="error" role="alert">{{ error }}</p>
    <p v-if="picker" class="hint">点击图片取色，颜色值可选中复制。</p>
    <p v-if="color" class="swatch"><i :style="{background:color.hex}"></i>{{ color.hex }} · {{ color.rgb }} · 不透明度 {{ color.alpha }}%</p>
    <canvas ref="canvas" width="0" :class="{picker}" @click="pick"></canvas>
  </section>
</template>
<style scoped>
canvas { display:block; max-width:100%; height:auto; margin:14px auto 0; }
canvas[width='0'] { display:none; }
.picker { cursor:crosshair; }
.select { width:auto; }
.swatch { display:flex; align-items:center; gap:8px; margin-top:12px; font-family:var(--font-mono); }
i { flex:none; width:32px; height:32px; border-radius:8px; border:1px solid var(--border); }
</style>
