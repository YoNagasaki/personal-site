<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { PDFDocument } from 'pdf-lib'
import { checkImage, useDownload } from './files'
import FileList from './FileList.vue'
const images = useRoute().params.id === 'image-pdf'
const files = ref([]), range = ref(''), busy = ref(false), error = ref(''), pages = ref(0)
const {url,replace} = useDownload()
watch([files,range],()=>{replace();error.value=''})
watch(files,()=>{range.value=''})
function indices(count) {
  if (!range.value.trim()) return Array.from({length:count},(_,i)=>i)
  const list=[]
  for (const part of range.value.split(/[,，]/)) {
    const match=/^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(part)
    const first=Number(match?.[1]), last=Number(match?.[2] || first)
    if (!first || first>last || last>count) throw new Error(`页码无效，请输入 1 到 ${count} 之间的页码。`)
    if (list.length+last-first+1>500) throw new Error('一次最多提取 500 页。')
    for (let i=first;i<=last;i++) list.push(i-1)
  }
  return list
}
async function addImage(pdf,file) {
  const img=checkImage(await createImageBitmap(file))
  const canvas=document.createElement('canvas')
  try {
    const scale=Math.min(1,2600/Math.max(img.width,img.height))
    canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale))
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.drawImage(img,0,0,canvas.width,canvas.height)
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94))
    const picture=await pdf.embedJpg(await blob.arrayBuffer())
    const page=pdf.addPage(img.width>img.height?[842,595]:[595,842])
    const {width,height}=picture.scaleToFit(page.getWidth(),page.getHeight())
    page.drawImage(picture,{x:(page.getWidth()-width)/2,y:(page.getHeight()-height)/2,width,height})
  } finally { img.close(); canvas.width=0 }
}
async function create() {
  replace(); error.value=''; busy.value=true
  try {
    const out=await PDFDocument.create()
    for (const file of files.value) {
      if (images) { await addImage(out,file); continue }
      const source=await PDFDocument.load(await file.arrayBuffer())
      const count=source.getPageCount()
      if (count>500 && !range.value.trim()) throw new Error('合并后的文件最多 500 页。')
      const list=indices(count)
      if (out.getPageCount()+list.length>500) throw new Error('合并后的文件最多 500 页。')
      const copied=await out.copyPages(source,list)
      for (const page of copied) out.addPage(page)
    }
    pages.value=out.getPageCount()
    if (!pages.value) throw new Error('没有可导出的页面。')
    replace(new Blob([await out.save()],{type:'application/pdf'}))
  } catch (e) {
    error.value=/^[\u4e00-\u9fff]/.test(e.message)?e.message:'无法处理文件，请检查文件是否损坏、加密或格式不正确。'
  } finally { busy.value=false }
}
</script>
<template>
  <section class="tool-panel">
    <FileList v-model="files" multiple :busy="busy" :accept="images?'image/png,image/jpeg,image/webp':'application/pdf,.pdf'" />
    <p class="hint">{{ images?'每张图片单独排成一页 A4，自动选择横竖方向。':'选多份 PDF 按顺序合并，选一份可按页码拆出新文件。暂不支持加密 PDF。' }}</p>
    <label v-if="!images && files.length===1" class="field">提取页码（留空保留所有页）<input v-model="range" :disabled="busy" class="input" placeholder="例如 1, 3-5, 8" /></label>
    <div class="tool-actions">
      <button class="btn btn-primary" :disabled="busy || !files.length" @click="create">{{ busy?'处理中…':images?'生成 PDF':files.length>1?'合并 PDF':'提取页面' }}</button>
      <a v-if="url" :href="url" class="btn btn-ghost" download="result.pdf">下载 PDF · {{ pages }} 页</a>
    </div>
    <p v-if="error" role="alert">{{ error }}</p>
  </section>
</template>
