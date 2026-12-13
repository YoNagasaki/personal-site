import { onBeforeUnmount, ref } from 'vue'

export function useDownload() {
  const url = ref('')
  let disposed = false
  function replace(blob) {
    if (disposed) return
    if (url.value) URL.revokeObjectURL(url.value)
    url.value = blob ? URL.createObjectURL(blob) : ''
  }
  onBeforeUnmount(() => { replace(); disposed = true })
  return { url, replace }
}

export function checkImage(img) {
  if (img.width * img.height > 20000000 || Math.max(img.width,img.height)>16000) {
    img.close()
    throw new Error('单张图片请控制在 2000 万像素以内，最长边不超过 16000 像素。')
  }
  return img
}
