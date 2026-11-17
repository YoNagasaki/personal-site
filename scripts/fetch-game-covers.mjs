// 抓取 Steam 游戏封面（使用固定 AppID，避免依赖被限流的搜索接口）
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const OUT_DIR = path.resolve('public/covers')

const games = [
  { file: 'game-hollow-knight.jpg', appId: 367520 },
  { file: 'game-stardew.jpg', appId: 413150 },
  { file: 'game-elden-ring.jpg', appId: 1245620 },
  { file: 'game-it-takes-two.jpg', appId: 1426210 },
  { file: 'game-civilization-6.jpg', appId: 289070 },
  { file: 'game-black-myth-wukong.jpg', appId: 2358720 },
  { file: 'game-sekiro.jpg', appId: 814380 },
  { file: 'game-cyberpunk-2077.jpg', appId: 1091500 }
]

async function download(url, file) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length < 2000) throw new Error('文件过小')
  await writeFile(path.join(OUT_DIR, file), buffer)
  return buffer.length
}

await mkdir(OUT_DIR, { recursive: true })

for (const game of games) {
  const base = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${game.appId}`
  try {
    const size = await download(`${base}/library_600x900.jpg`, game.file)
    console.log(`ok   ${game.file}  ${Math.round(size / 1024)} KB`)
  } catch (error) {
    try {
      const size = await download(`${base}/header.jpg`, game.file)
      console.log(`ok*  ${game.file}  ${Math.round(size / 1024)} KB (header)`)
    } catch (fallbackError) {
      console.log(`fail ${game.file}  ${fallbackError.message}`)
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 300))
}
